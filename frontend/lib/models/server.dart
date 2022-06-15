class Server {
  late final String _ip;
  late final int _port;
  late final String _url;

  Server() {
    _ip = "127.0.0.1";
    _port = 5000;
    _url = 'http://$_ip:$_port/';
  }

  String getUrl() {
    return _url;
  }
}
