import '../models/HttpResponse/http_response.dart';
import '../models/manga/MangaTitle/MangaTitle.dart';
import "./http_session.dart";

class MangaConnections {
  static Future<MangaTitle> getTitles(int page, int pageSize) async {
    HttpSession session = HttpSession();
    await session.login("admin", "danga");
    HttpResponse resp = await session
        .get("manga/titles", parameters: {"page": page, "pageSize": pageSize});
    print(resp.data);
    return MangaTitle.fromJson(resp.data as Map<String, dynamic>);
  }
}
