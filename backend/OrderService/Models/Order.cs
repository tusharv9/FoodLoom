namespace OrderService.Models;

public class Order
{
    public int Id {get; set; }
    public string CustomerId {get; set; } = string.Empty;
    public string CustomerEmail {get; set; } = string.Empty;
    public string RestaurantName {get; set; } = string.Empty;
    public string Items { get; set; } = string.Empty;
    public decimal TotalAmount {get; set;} 
    public string Status {get; set;} = "Placed";
    public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
}