<?php

require_once 'db.php';

//ambil dari id dari url
$getproductid = $_GET['id'];

//query hapus data product berdasarkan id
$sql = "DELETE FROM produk WHERE id = $getproductid";
if ($conn->query($sql) === TRUE) {
    header("Location: product_list.php");
} else {
    echo "Error deleting record: " . $conn->error;
}

$conn->close();
?>
