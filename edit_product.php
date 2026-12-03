<?php
require_once 'db.php';

$getproductid = $_GET['id'];

$name = $_POST['name'];
$description = $_POST['description'];
$price = $_POST['price'];

$image = $_FILES['image']['name'];
$tmpname = $_FILES['image']['tmp_name'];
$folder = "uploads/" . $image;
move_uploaded_file($tmpname, $folder);

if ($image) {
    $sql = "UPDATE products SET name='$name', description='$description', price='$price', image='$image' 
            WHERE id='$getproductid'";
} else {
    $sql = "UPDATE products SET name='$name', description='$description', price='$price' 
            WHERE id='$getproductid'";
}

if ($conn->query($sql) === TRUE) {
    header('Location: product_list.php');
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>