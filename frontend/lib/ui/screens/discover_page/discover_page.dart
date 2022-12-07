import 'package:flutter/material.dart';

import '../../../models/HttpResponse/http_response.dart';
import '../../../models/manga/MangaTitle/MangaTitle.dart';
import '../../../providers/manga.dart';
import '../../widgets/discoverPhoto.dart';

class DiscoverPage extends StatelessWidget {
  DiscoverPage({Key? key}) : super(key: key);

  Future<MangaTitle> titlesFuture = MangaConnections.getTitles(1, 20);

  @override
  Widget build(BuildContext context) {
    return Center(
      child: FutureBuilder(
        future: titlesFuture,
        builder: (context, snapshot) {
          Widget child;
          if (snapshot.hasData) {
            MangaTitle t = snapshot.data as MangaTitle;
            List<DiscoverPhoto> dPhotos =
                t.titles.map((e) => DiscoverPhoto(title: e)).toList();
            child = GridView.count(
              crossAxisCount: 5,
              children: dPhotos,
            );
          } else if (snapshot.hasError) {
            child = Text(snapshot.error.toString());
          } else {
            child = Text("Loading");
          }

          return child;
        },
      ),
    );
  }
}
