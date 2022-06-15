import './httpRequests.dart' as http;
import 'package:http/http.dart';

import '../models/title.dart';
import '../models/source.dart';

Future<List<Title>> getMangas(Source source) async {
  List<Title> titles = [];
  Response response = await http.get(endpoint: '${source.getName()}/mangas');
  List<Map<String, dynamic>> maps = http.convertRespBody(response);
  for (var map in maps) {
    titles.add(Title.fromJson(map));
  }
  return titles;
}
