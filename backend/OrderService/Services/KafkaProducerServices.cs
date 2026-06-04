using Confluent.Kafka;
using System.Collections.Concurrent;
using System.Text.Json;

namespace OrderService.Services;

public class KafkaProducerService
{
    private readonly IProducer<string,string> _producer;
    public KafkaProducerService(IConfiguration config)
    {
        var producerConfig = new ProducerConfig
        {
            BootstrapServers = config["Kafka:BootstrapServers"],
        };
        _producer = new ProducerBuilder<string,string>(producerConfig).Build();
    }
    public async Task PublishAsync(string topic, object message)
    {
        var json = JsonSerializer.Serialize(message);
        await _producer.ProduceAsync(topic, new Message<string, string>
        {
            Key = Guid.NewGuid().ToString(),
            Value = json
        });

        Console.WriteLine($"[Kafka] Published to {topic}: {json}");
    }
}