using Microsoft.AspNetCore.SignalR;

namespace DeliveryTrackingService.Hubs;

public class DeliveryHub : Hub
{
    // Client calls this to join their order's group
    public async Task JoinOrderGroup(string orderId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"order_{orderId}");
        Console.WriteLine($"[SignalR] Client joined group: order_{orderId}");
    }

    // Client calls this to leave the group
    public async Task LeaveOrderGroup(string orderId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"order_{orderId}");
    }
}