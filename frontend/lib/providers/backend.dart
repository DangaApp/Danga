import "package:http/http.dart" as http;
import "dart:convert";

import "../models/http_response.dart";

class Backend {
  static const String baseURL = "http://127.0.0.1:5000";

  static Future<bool> checkConnection() async {
    HttpResponse res = await sendGet("api");
    return res.statusCode == 200;
  }

  static Future<HttpResponse> login(String username, String password) {
    return sendPost("login", body: {username: username, password: password});
  }

  static Future<HttpResponse> logout() {
    return sendPost("logout");
  }

  static Future<HttpResponse> sendGet(String endpoint,
      {Map<String, String>? headers, Map<String, dynamic>? parameters}) async {
    String paramString = "";
    if (parameters != null) {
      paramString = _getParameters(parameters);
    }
    http.Response res =
        await http.get(_getUrl(endpoint, paramString), headers: headers);
    return _parseResponse(res);
  }

  static Future<HttpResponse> sendPost(String endpoint,
      {Map<String, String>? headers, Object? body}) async {
    http.Response res =
        await http.post(_getUrl(endpoint, ""), headers: headers, body: body);
    return _parseResponse(res);
  }

  static Uri _getUrl(String endpoint, String parameters) {
    return Uri.parse("$baseURL/$endpoint$parameters");
  }

  static String _getParameters(Map<String, dynamic> parameters) {
    if (parameters.isEmpty) {
      return "";
    }

    String params = "?";
    parameters.forEach((key, value) => {
          if (params != "?")
            {params = "$params&$key=$value"}
          else
            {params = "$params$key=$value"}
        });

    return params;
  }

  static HttpResponse _parseResponse(http.Response res) {
    HttpResponse r = HttpResponse.fromJson(jsonDecode(res.body));
    r.statusCode = res.statusCode;
    return r;
  }
}
