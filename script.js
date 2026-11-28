
// MAI Solution Hub Website

document.addEventListener("DOMContentLoaded", function () {

  // Memperbarui tahun copyright secara otomatis
    const footerText = document.querySelector("footer p");

      if (footerText) {
          footerText.textContent =
                "© " + new Date().getFullYear() +
                      " MAI Solution Hub. All Rights Reserved.";
                        }

                          // Efek halus saat membuka bagian halaman
                            document.querySelectorAll('a[href^="#"]').forEach(function (link) {
                                link.addEventListener("click", function (event) {
                                      const target = document.querySelector(this.getAttribute("href"));

                                            if (target) {
                                                    event.preventDefault();
                                                            target.scrollIntoView({
                                                                      behavior: "smooth"
                                                                              });
                                                                                    }
                                                                                        });
                                                                                          });

                                                                                          });
                                                                                          