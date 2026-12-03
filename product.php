<?php
require_once 'db.php';
$name = $_POST  ['name'];
$cateogry_id = $_POST ['category_id'];
$description = $_POST ['description'];
$price = $_POST ['price'];
$image_file = $_FILES ['image']['name'];
$picture = $_FILES ['image']['tmp_name'];

move_uploaded_file($picture, 'uploads/' . $image_file);
$sql = "INSERT INTO produk (name, category_id, description, price, image)VALUES(?,?,?,?,?)";
$stmt =   $conn->prepare($sql);
$stmt ->bind_param("sisis", $name, $cateogry_id, $description, $price, $image_file);

if ($stmt->execute()){
    echo "<script>
    alert('tambah produk berhasil');
    location.href = 'product_list.php';
    </script>";
} else {
     echo "<script>
    alert('tambah produk gagal');
    location.href = 'product_list.php';
    </script>";
}

$stmt ->close();
$conn ->close();
?>
