# Angular + ASP.NET Core Full-Stack Application

An original full-stack portfolio sample demonstrating an Angular client integrated with an ASP.NET Core API.

## Implemented starter
- ASP.NET Core controller example for listing and creating work items.
- Typed Angular `HttpClient` service for the corresponding API operations.

## Integration note
The API route is `/api/workitems`. Configure the Angular development proxy or deployment reverse proxy to forward `/api` requests to the ASP.NET Core host. Add `provideHttpClient()` to the Angular application providers.

## Next steps
Add the Angular workspace and screens, persistence with EF Core, authentication, validation UX, automated tests, Docker, and CI.

All code is original portfolio sample work.
