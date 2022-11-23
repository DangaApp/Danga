import 'package:flutter/material.dart';

import "./ui/screens/home_screen.dart";
import "./ui/screens/login_page.dart";

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Danga',
      theme: ThemeData(
        primarySwatch: Colors.blueGrey,
      ),
      initialRoute: "/",
      routes: {
        "/": (context) => MyHomePage(),
        "/login": (context) => MyLoginPage(),
      },
    );
  }
}
