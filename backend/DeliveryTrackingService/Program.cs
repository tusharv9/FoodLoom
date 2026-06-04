using DeliveryTrackingService.Hubs;
using DeliveryTrackingService.Services;

var builder = WebApplication.CreateBuilder(args);

// SignalR
builder.Services.AddSignalR();

// Kafka consumer (runs in background)
builder.Services.AddHostedService<KafkaConsumerService>();

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS — SignalR needs specific CORS config
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
        policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()); // Required for SignalR
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowAll");

// Map the SignalR hub
app.MapHub<DeliveryHub>("/hubs/delivery");

app.MapControllers();
app.Run();