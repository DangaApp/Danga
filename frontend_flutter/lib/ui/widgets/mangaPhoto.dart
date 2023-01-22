import 'package:flutter/material.dart';
import "../../models/manga/MangaTitle/MangaTitle.dart" as Manga;

class MangaPhoto extends StatelessWidget {
  final Function onPress;
  final Manga.Title title;

  const MangaPhoto({Key? key, required this.onPress, required this.title})
      : super(key: key);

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
                  child: Image.network(title.mainCover.image512.proxyUrl),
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
