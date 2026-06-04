using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OrderService.Data;
using OrderService.DTOs;
using OrderService.Models;
using OrderService.Services;

namespace OrderService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly OrderDbContext _db;
    private readonly KafkaProducerService _kafka;

    public OrderController(OrderDbContext db, KafkaProducerService kafka)
    {
        _db = db;
        _kafka = kafka;
    }

    // POST api/order
    [HttpPost]
    public async Task<IActionResult> CreateOrder(CreateOrderDto dto)
    {
        // Save order to database
        var order = new Order
        {
            CustomerId = dto.CustomerId,
            CustomerEmail = dto.CustomerEmail,
            RestaurantName = dto.RestaurantName,
            Items = dto.Items,
            TotalAmount = dto.TotalAmount,
            Status = "Placed"
        };

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        // Publish to Kafka
        await _kafka.PublishAsync("ORDER_CREATED", new
        {
            OrderId = order.Id,
            order.CustomerEmail,
            order.RestaurantName,
            order.Items,
            order.TotalAmount,
            Status = "Order Placed",
            order.CreatedAt
        });

        return Ok(order);
    }

    // GET api/order?email=user@example.com
    [HttpGet]
    public async Task<IActionResult> GetOrders([FromQuery] string? email)
    {
        var query = _db.Orders.AsQueryable();

        if (!string.IsNullOrWhiteSpace(email))
            query = query.Where(o => o.CustomerEmail == email);

        var orders = await query
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders);
    }

    // GET api/order/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetOrder(int id)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order == null) return NotFound();
        return Ok(order);
    }

    // PUT api/order/{id}/status
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order == null) return NotFound();

        order.Status = status;
        await _db.SaveChangesAsync();

        // Publish status update to Kafka
        await _kafka.PublishAsync("ORDER_STATUS_UPDATED", new
        {
            OrderId = order.Id,
            order.CustomerEmail,
            NewStatus = status
        });

        return Ok(order);
    }
}