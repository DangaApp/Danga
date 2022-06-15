import 'dart:async';
import 'dart:convert';

import 'package:http/http.dart' as http;
import '../models/server.dart';

final Server server = Server();

Future<http.Response> get(
    {required String endpoint, Map<String, String>? headers}) {
  Uri uri = Uri.parse('${server.getUrl()}$endpoint');
  return http.get(uri, headers: headers);
}

Future<http.Response> post({
  required String endpoint,
  Map<String, String>? headers,
  Object? body,
}) {
  Uri uri = Uri.parse('${server.getUrl()}$endpoint');
  return http.post(uri, headers: headers, body: body);
}

List<Map<String, dynamic>> convertRespBody(http.Response response) {
  List<Map<String, dynamic>> maps = [];
  if (response.statusCode == 200) {
    List<dynamic> values = [];
    values = json.decode(response.body);
    for (int i = 0; i < values.length; i++) {
      if (values[i] != null) {
        Map<String, dynamic> map = values[i];
        maps.add(map);
      }
    }
  }
  return maps;
}
