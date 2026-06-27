const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>My IT Journey</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial, Helvetica, sans-serif;
}

body{
    background:#f4f7fb;
    color:#333;
}

header{
    background:#2563eb;
    color:white;
    text-align:center;
    padding:40px;
}

header h1{
    font-size:36px;
}

header p{
    margin-top:10px;
}

.container{
    width:85%;
    max-width:900px;
    margin:30px auto;
}

.card{
    background:white;
    padding:25px;
    margin-bottom:20px;
    border-radius:12px;
    box-shadow:0 3px 10px rgba(0,0,0,.1);
}

h2{
    color:#2563eb;
    margin-bottom:10px;
}

footer{
    text-align:center;
    padding:20px;
    color:#666;
}
</style>

</head>

<body>

<header>
<h1>My IT Journey</h1>
<p>Learning Today, Building Tomorrow.</p>
</header>

<div class="container">

<div class="card">
<h2>👤 Identitas Umum</h2>

<p><strong>Nama :</strong> Naishyra Mazheela</p>
<p><strong>Program Studi :</strong> Sistem Informasi</p>
<p><strong>Universitas :</strong> (Isi nama universitasmu)</p>

</div>

<div class="card">

<h2>💻 Alasan Memilih Jurusan SI</h2>

<p>
Saya memilih Program Studi Sistem Informasi karena ingin memahami bagaimana teknologi dapat membantu menyelesaikan berbagai permasalahan dan menciptakan solusi yang bermanfaat bagi masyarakat.
</p>

</div>

<div class="card">

<h2>🚀 Motivasi Belajar Teknologi</h2>

<p>
Saya termotivasi untuk terus belajar teknologi karena perkembangan dunia digital yang sangat pesat. Saya ingin meningkatkan kemampuan agar dapat mengikuti perkembangan tersebut dan memberikan kontribusi melalui inovasi teknologi.
</p>

</div>

<div class="card">

<h2>❤️ Minat di Bidang IT</h2>

<ul>
<li>Web Development</li>
<li>UI/UX Design</li>
<li>Cloud Computing</li>
</ul>

</div>

<div class="card">

<h2>🎯 Cita-cita dan Tujuan Karier</h2>

<p>
Saya bercita-cita menjadi seorang profesional di bidang teknologi yang mampu mengembangkan aplikasi yang bermanfaat, terus belajar hal-hal baru, dan memberikan solusi digital yang berdampak positif bagi banyak orang.
</p>

</div>

</div>

<footer>

© 2026 | My IT Journey

</footer>

</body>

</html>
`);
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:\${PORT}`);
});
