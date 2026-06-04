using Confluent.Kafka;
using DeliveryTrackingService.Hubs;
using Microsoft.AspNetCore.SignalR;
using System.Text.Json;

namespace DeliveryTrackingService.Services;

public class KafkaConsumerService : BackgroundService
{
    private readonly IHubContext<DeliveryHub> _hubContext;
    private readonly IConfiguration _config;

    public KafkaConsumerService(
        IHubContext<DeliveryHub> hubContext,
        IConfiguration config)
    {
        _hubContext = hubContext;
        _config = config;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        var consumerConfig = new ConsumerConfig
        {
            BootstrapServers = _config["Kafka:BootstrapServers"],
            GroupId = "delivery-tracking-group",
            AutoOffsetReset = AutoOffsetReset.Earliest
        };

        using var consumer = new ConsumerBuilder<string, string>(consumerConfig).Build();

        // Subscribe to both topics
        consumer.Subscribe(new[] { "ORDER_CREATED", "ORDER_STATUS_UPDATED" });

        Console.WriteLine("[Kafka Consumer] Listening for events...");

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                var result = consumer.Consume(TimeSpan.FromMilliseconds(500));
                if (result == null) continue;

                Console.WriteLine($"[Kafka] Received from {result.Topic}: {result.Message.Value}");

                var payload = JsonSerializer.Deserialize<JsonElement>(result.Message.Value);

                // Get orderId from the message
                var orderId = payload.GetProperty("OrderId").GetInt32().ToString();

                // Push to all clients watching this order
                await _hubContext.Clients
                    .Group($"order_{orderId}")
                    .SendAsync("OrderStatusUpdated", new
                    {
                        OrderId = orderId,
                        Status = GetStatus(result.Topic, payload),
                        Timestamp = DateTime.UtcNow
                    }, stoppingToken);
            }
            catch (ConsumeException ex)
            {
                Console.WriteLine($"[Kafka Error] {ex.Message}");
            }
        }

        consumer.Close();
    }

    private string GetStatus(string topic, JsonElement payload) =>
        topic switch
        {
            "ORDER_CREATED" => "Order Placed",
            "ORDER_STATUS_UPDATED" => payload
                .GetProperty("NewStatus").GetString() ?? "Updated",
            _ => "Unknown"
        };
}