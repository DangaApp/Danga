import 'package:http/http.dart' as http;
import '../models/server.dart';

final Server server = Server();

Future<http.Response> get(String url, Map<String, String>? headers) {
  Uri uri = Uri.parse(url);
  return http.get(uri, headers: headers);
}

Future<http.Response> post(
  String url, {
  Map<String, String>? headers,
  Object? body,
}) {
  Uri uri = Uri.parse(url);
  return http.post(uri, headers: headers, body: body);
}
