function setCookie(name, value, options = {}) {
  let cokieStri = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.expires) {
    cokieStri += `; expires=${options.expires.toUTCString()}`;
  }

  if (options.path) {
    cokieStri += `; path=${options.path}`;
  }

  if (options.domain) {
    cokieStri += `; domain=${options.domain}`;
  }

  if (options.secure) {
    cokieStri += `; secure`;
  }

  if (options.sameSite) {
    cokieStri += `; sameSite=${options.sameSite}`;
  }

  
  document.cookie = cokieStri;
}

function getCookie(name) {
  let cookies = document.cookie.split(";");

  for (let index = 0; index < cookies.length; index++) {
    let cookie = cookies[index].trim().split("=");

    if (cookie[0] == name) {
      return decodeURIComponent(cookie[1]);
    }
  }

  return null;
}

let days = 7;
let expiryDate = new Date();
expiryDate.setDate(expiryDate.getDate() + days);

let cookieSetting = {
  expires: expiryDate,
  path: "/",
  secure: false,
  sameSite: "strict",
};

setCookie("Ali", "295", cookieSetting);
let cookiesData = getCookie("Ali");
console.log(document.cookie);
