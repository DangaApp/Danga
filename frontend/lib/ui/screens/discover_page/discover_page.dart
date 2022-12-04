import 'package:flutter/material.dart';

import '../../../models/http_response.dart';
import '../../../providers/manga.dart';

class DiscoverPage extends StatelessWidget {
  DiscoverPage({Key? key}) : super(key: key);

  Future<HttpResponse> titlesFuture = MangaConnections.getTitles(1, 5);

  @override
  Widget build(BuildContext context) {
    return Center(
      child: FutureBuilder(
        future: titlesFuture,
        builder: (context, snapshot) {
          Widget child;
          if (snapshot.hasData) {
            child = Text("Success");
          } else if (snapshot.hasError) {
            child = Text("Error");
          } else {
            child = Text("Loading");
          }

          return child;
        },
      ),
    );
  }
}
