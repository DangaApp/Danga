import 'package:flutter/material.dart';

class MyHomePage extends StatefulWidget {
  const MyHomePage({Key? key}) : super(key: key);

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  @override
  Widget build(BuildContext context) {
    ButtonStyle actionButtonStyle = TextButton.styleFrom();

    return Scaffold(
      appBar: AppBar(
        title: const SizedBox(
          height: 40,
          child: Image(
            image: AssetImage("../assets/logo/danga_transparent.png"),
          ),
        ),
        actions: [
          TextButton(
              child: const Text("Library"),
              onPressed: () => {},
              style: actionButtonStyle),
          TextButton(
              child: const Text("Discover"),
              onPressed: () => {},
              style: actionButtonStyle),
          TextButton(
              child: const Text("Downloads"),
              onPressed: () => {},
              style: actionButtonStyle),
          TextButton(
              child: const Text("Settings"),
              onPressed: () => {},
              style: actionButtonStyle),
        ],
      ),
    );
  }
}
