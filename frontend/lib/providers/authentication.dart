import '../models/http_response.dart';
import 'connections.dart';

class AuthenticationConnections {
  static Future<HttpResponse> login(String username, String password) {
    return Connections.sendPost("auth/login",
        body: {"username": username, "password": password});
  }

  static Future<HttpResponse> logout() {
    return Connections.sendPost("auth/logout");
  }

  static Future<HttpResponse> register(
      String username, String password, List<int> permissions) {
    return Connections.sendPost("auth/signup");
  }
}
