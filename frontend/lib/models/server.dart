class Server {
  late final String ip;
  late final int port;
  late final String url;

  Server() {
    ip = "127.0.0.1";
    port = 5000;
    url = 'http://$ip:$port/';
  }
}
