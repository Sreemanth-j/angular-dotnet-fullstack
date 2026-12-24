using Microsoft.AspNetCore.Mvc;

namespace Portfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class WorkItemsController : ControllerBase
{
    private static readonly List<WorkItemDto> Items =
    [
        new(1, "Connect Angular to ASP.NET Core", false),
        new(2, "Add client-side validation", true)
    ];

    [HttpGet]
    public ActionResult<IReadOnlyList<WorkItemDto>> GetAll() => Ok(Items);

    [HttpPost]
    public ActionResult<WorkItemDto> Create(CreateWorkItemRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return ValidationProblem(new Dictionary<string, string[]> { ["title"] = ["Title is required."] });

        var item = new WorkItemDto(Items.Max(x => x.Id) + 1, request.Title.Trim(), false);
        Items.Add(item);
        return CreatedAtAction(nameof(GetAll), new { id = item.Id }, item);
    }
}

public sealed record WorkItemDto(int Id, string Title, bool IsComplete);
public sealed record CreateWorkItemRequest(string Title);
