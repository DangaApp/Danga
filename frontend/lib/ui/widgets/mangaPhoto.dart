import 'package:flutter/material.dart';
import "../../models/manga/MangaTitle/MangaTitle.dart" as Manga;

class MangaPhoto extends StatelessWidget {
  final Function onPress;
  final Manga.Title title;

  const MangaPhoto({Key? key, required this.onPress, required this.title})
      : super(key: key);

  final String proxyServer = "http://192.168.1.225:4040/image/";

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        onPress();
      },
      child: Container(
        color: Colors.blue,
        child: Column(
          children: [
            Expanded(
                child: Container(
                  color: Colors.blue,
                  child:
                      Image.network("$proxyServer${title.mainCover.image512}"),
                ),
                flex: 3),
            Expanded(
                child: Container(
                  color: Colors.pink,
                  child: Text(title.title),
                ),
                flex: 1),
          ],
        ),
      ),
    );
  }
}
