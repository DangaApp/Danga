import 'package:flutter/material.dart';

class MangaPhoto extends StatelessWidget {
  final Function onPress;
  const MangaPhoto({Key? key, required this.onPress}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {},
      child: Container(
        color: Colors.blue,
        child: Column(
          children: [
            Expanded(child: Container(color: Colors.blue), flex: 3),
            Expanded(child: Container(color: Colors.pink), flex: 1),
          ],
        ),
      ),
    );
  }
}
