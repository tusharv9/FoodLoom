namespace OrderService.DTOs;

public class CreateOrderDto
{
    public string CustomerId { get; set; } = string.Empty;
    public string CustomerEmail { get; set; } = string.Empty;
    public string RestaurantName { get; set; } = string.Empty;
    public string Items { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
}