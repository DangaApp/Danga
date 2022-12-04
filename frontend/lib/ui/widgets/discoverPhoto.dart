import 'package:flutter/material.dart';

import 'mangaPhoto.dart';

class DiscoverPhoto extends MangaPhoto {
  final String mangaDexId;
  final String photoUrl;
  final String title;
  DiscoverPhoto(
      {Key? key,
      required this.mangaDexId,
      required this.photoUrl,
      required this.title})
      : super(
            key: key,
            onPress: () {
              print("$mangaDexId pressed");
            },
            photoUrl: photoUrl,
            title: title);
}
