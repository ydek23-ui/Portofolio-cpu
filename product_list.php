<?php
require_once 'db.php';
$sql = "SELECT * FROM produk";
$result = $conn->query($sql);

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <a href="product_create.php">Tambah</a>
    <table border="1px solid">
        <tr>
            <th>id</th>
            <th>product name</th>
            <th>product description</th>
            <th>product price</th>
            <th>product image</th>
            <th>action</th>
        </tr>
        <?php
        while ($products = $result->fetch_assoc()) {
            ?>
            <tr>
                <td><?= $products['id'] ?></td>
                <td><?= $products['name'] ?></td>
                <td><?= $products['description'] ?></td>
                <td><?= $products['price'] ?></td>
                <td>
                    <img src="uploads/<?= $products['image'] ?>" alt="" width="20%">
                </td>
                <td>
                    <a href="edit_product_from.php?id=<?= $products['id'] ?>">edit</a>
                    <a href="delete_product.php?id=<?= $products['id'] ?>">delete</a>
                </td>

            </tr>
            <?php
        } ?>



    </table>
</body>

</html>