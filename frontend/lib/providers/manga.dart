import '../models/http_response.dart';
import "./http_session.dart";

class MangaConnections {
  static Future<HttpResponse> getTitles(int page, int pageSize) async {
    HttpSession session = HttpSession();
    await session.login("admin", "danga");
    HttpResponse resp = await session
        .get("manga/titles", parameters: {"page": page, "pageSize": pageSize});
    return resp;
  }
}
