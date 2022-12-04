import 'package:flutter/material.dart';

class MangaPhoto extends StatelessWidget {
  final Function onPress;
  final String photoUrl;
  final String title;

  const MangaPhoto(
      {Key? key,
      required this.onPress,
      required this.photoUrl,
      required this.title})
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
                  child: Image.network(photoUrl),
                ),
                flex: 3),
            Expanded(
                child: Container(
                  color: Colors.pink,
                  child: Text(title),
                ),
                flex: 1),
          ],
        ),
      ),
    );
  }
}
