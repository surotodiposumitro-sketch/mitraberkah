const App = {
  session: null,

  init() {
    this.session = JSON.parse(sessionStorage.getItem("session"));
    if (!this.session) {
      location.href = "login.html";
      return;
    }
    Router.loadDefault();
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
