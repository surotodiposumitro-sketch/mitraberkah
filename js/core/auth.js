async function login() {
  const pin = document.getElementById("pin").value;
  if (pin.length !== 6) return showErr("PIN harus 6 digit");

  const hash = await hashPin(pin);

  const tx = db.transaction("users", "readonly");
  const store = tx.objectStore("users");

  store.getAll().onsuccess = e => {
    const user = e.target.result.find(
      u => u.pin_hash === hash && u.aktif
    );

    if (!user) return showErr("PIN salah");

    sessionStorage.setItem("session", JSON.stringify({
      user_id: user.user_id,
      nama: user.nama,
      role: user.role,
      login_at: new Date().toISOString()
    }));

    location.href = "index.html";
  };
}

function showErr(msg) {
  document.getElementById("error").innerText = msg;
}
