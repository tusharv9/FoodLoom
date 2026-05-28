// Models/AppUser.cs
using Microsoft.AspNetCore.Identity;

namespace AuthService.Models;

public class AppUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;
    public string Role { get; set; } = "Customer"; // Customer | RestaurantOwner | Admin
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}