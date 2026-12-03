<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="product.php" method="post" enctype="multipart/form-data">
        <input type="text" name="name" id="name" placeholder="input produk name...." >
        <br>
        <input type="number" name="category_id" id="category_id" placeholder="input category id...." >
        <br>
        <input type="text" name="description" id="description" placeholder="input produk description...." >
        <br>
        <input type="number" name="price" id="price" placeholder="input produk price...." >
        <br>
        <input type="file" name="image" id="image" placeholder="input produk image...." >
        <button type="submit">add produk</button>
    </form>
</body>
</html>
