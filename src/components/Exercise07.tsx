import React, { Component } from "react";
import "./Exercise07.css"; 

type Theme = "light" | "dark";
type Language = "english" | "vietnamese";

export default class Exercise07 extends Component {
  state = {
    theme: "light" as Theme,
    language: "english" as Language,
  };

  render() {
    const { theme, language } = this.state;

    let message = "";
    if (theme === "light" && language === "english") {
      message = "Hello, the application is using light theme and English.";
    } else if (theme === "dark" && language === "vietnamese") {
      message = "Xin chào, ứng dụng đang dùng giao diện tối và tiếng Việt.";
    } else {
      message = `Theme: ${theme}, Language: ${language}`;
    }

    return (
      <div className={`app ${theme}`}>
        <h2>App State Management</h2>
        <p>{message}</p>
        <button
          onClick={() =>
            this.setState({ theme: theme === "light" ? "dark" : "light" })
          }
        >
          Toggle Theme
        </button>
        <button
          onClick={() =>
            this.setState({
              language: language === "english" ? "vietnamese" : "english",
            })
          }
        >
          Toggle Language
        </button>
      </div>
    );
  }
}
