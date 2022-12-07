import 'package:flutter/material.dart';

import 'mangaPhoto.dart';
import "../../models/manga/MangaTitle/MangaTitle.dart" as Manga;

class DiscoverPhoto extends MangaPhoto {
  final Manga.Title title;
  DiscoverPhoto({Key? key, required this.title})
      : super(
            key: key,
            onPress: () {
              print("${title.id} pressed");
            },
            title: title);
}
