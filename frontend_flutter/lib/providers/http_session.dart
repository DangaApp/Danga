import "package:http/http.dart" as http;
import "dart:convert";

import '../models/HttpResponse/http_response.dart';

class HttpSession {
  static final HttpSession _instance = HttpSession._internal();

  final String _baseUrl = "http://192.168.1.3:5000/api";
  // final String _baseUrl = "http://192.168.1.225:5000/api";
  // final String _baseUrl = "http://127.0.0.1:5000/api";

  factory HttpSession() {
    return _instance;
  }

  HttpSession._internal();

  Future<HttpResponse> login(String username, String password) async {
    http.Response res = await http.post(_getUrl("auth/login", ""),
        body: {"username": username, "password": password});

    return _parseResponse(res);
  }

  Future<HttpResponse> logout() async {
    Map<String, String> headers = null as Map<String, String>;
    http.Response res =
        await http.post(_getUrl("auth/logout", ""), headers: headers);
    return _parseResponse(res);
  }

  Future<HttpResponse> get(String endpoint,
      {Map<String, String>? headers, Map<String, dynamic>? parameters}) async {
    String paramString = "";
    if (parameters != null) {
      paramString = _getParameters(parameters);
    }

    http.Response res =
        await http.get(_getUrl(endpoint, paramString), headers: headers);
    return _parseResponse(res);
  }

  Future<HttpResponse> post(
    String endpoint, {
    Map<String, String>? headers,
    Map<String, dynamic>? body,
  }) async {
    http.Response res =
        await http.post(_getUrl(endpoint, ""), headers: headers, body: body);
    return _parseResponse(res);
  }

  // Private methods
  String _getParameters(Map<String, dynamic> parameters) {
    if (parameters.isEmpty) return "";

    String params = "?";
    parameters.forEach((key, value) => {
          if (params != "?")
            {params = "$params&$key=$value"}
          else
            {params = "$params$key=$value"}
        });

    return params;
  }

  Uri _getUrl(String endpoint, String parameters) {
    return Uri.parse("$_baseUrl/$endpoint$parameters");
  }

  HttpResponse _parseResponse(http.Response res) {
    HttpResponse r = HttpResponse.fromJson(jsonDecode(res.body));
    r.statusCode = res.statusCode;
    print(r.toString());
    return r;
  }
}
