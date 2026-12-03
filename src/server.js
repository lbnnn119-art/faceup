require("dotenv").config({
    path: require("path").resolve(__dirname, "../.env")
});

const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const PUBLIC_PATH = path.join(__dirname, "../public");

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "FACEUP",
    waitForConnections: true,
    connectionLimit: 10,
    decimalNumbers: true
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    name: "faceup.sid",
    secret: process.env.SESSION_SECRET || "change-this-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(express.static(PUBLIC_PATH));

function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "Необходимо авторизоваться."
        });
    }

    next();
}

function regenerateSession(req) {
    return new Promise((resolve, reject) => {
        req.session.regenerate(error => {
            if (error) reject(error);
            else resolve();
        });
    });
}

function destroySession(req) {
    return new Promise((resolve, reject) => {
        req.session.destroy(error => {
            if (error) reject(error);
            else resolve();
        });
    });
}

function getUser(userId) {
    return db.execute(
        `SELECT Users_ID, Email, Name_Surname, Phone
         FROM Users
         WHERE Users_ID = ?`,
        [userId]
    ).then(([rows]) => rows[0] || null);
}

const brandMap = {
    "globe": "Globe",
    "santa-cruz": "Santa Cruz",
    "vans": "Vans",
    "fallen": "Fallen"
};

const categoryMap = {
    "completes": "Скейтборды в сборе",
    "decks": "Деки",
    "griptape": "Шкурки для скейта",
    "wheels": "Колёса для скейта",
    "shoes": "Кеды",
    "slip-ons": "Слипоны"
};

app.get("/api/products", asyncHandler(async (req, res) => {
    const { brand, category, search } = req.query;

    let sql = `
        SELECT
            p.Products_ID AS id,
            p.Title AS title,
            p.Price AS price,
            b.Name AS brand,
            c.Name AS category
        FROM Products p
        JOIN Brands b
            ON p.Brands_ID = b.Brands_ID
        JOIN Categories c
            ON p.Categories_ID = c.Categories_ID
        WHERE 1 = 1
    `;

    const params = [];

    if (brand && brand !== "all") {
        if (!brandMap[brand]) {
            return res.status(400).json({
                message: "Неизвестный бренд."
            });
        }

        sql += " AND b.Name = ?";
        params.push(brandMap[brand]);
    }

    if (category && category !== "all") {
        if (!categoryMap[category]) {
            return res.status(400).json({
                message: "Неизвестная категория."
            });
        }

        sql += " AND c.Name = ?";
        params.push(categoryMap[category]);
    }

    if (search) {
        sql += " AND p.Title LIKE ?";
        params.push(`%${String(search).slice(0, 100)}%`);
    }

    sql += " ORDER BY p.Products_ID";

    const [products] = await db.execute(sql, params);

    res.json(products);
}));

app.post("/api/register", asyncHandler(async (req, res) => {
    const email = String(req.body.email || "")
        .trim()
        .toLowerCase();

    const password = String(req.body.password || "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            message: "Введите корректный email."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Пароль должен содержать минимум 8 символов."
        });
    }

    const hash = await bcrypt.hash(password, 12);
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [result] = await connection.execute(
            `INSERT INTO Users (Email, Password)
             VALUES (?, ?)`,
            [email, hash]
        );

        await connection.execute(
            `INSERT INTO Cart (Users_ID)
             VALUES (?)`,
            [result.insertId]
        );

        await connection.commit();

        await regenerateSession(req);
        req.session.userId = result.insertId;

        res.status(201).json({
            message: "Регистрация прошла успешно.",
            user: await getUser(result.insertId)
        });

    } catch (error) {
        await connection.rollback();

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Этот email уже зарегистрирован."
            });
        }

        throw error;

    } finally {
        connection.release();
    }
}));

app.post("/api/login", asyncHandler(async (req, res) => {
    const email = String(req.body.email || "")
        .trim()
        .toLowerCase();

    const password = String(req.body.password || "");

    const [rows] = await db.execute(
        `SELECT Users_ID, Email, Password
         FROM Users
         WHERE Email = ?`,
        [email]
    );

    if (
        !rows.length ||
        !(await bcrypt.compare(password, rows[0].Password))
    ) {
        return res.status(401).json({
            message: "Неверный email или пароль."
        });
    }

    const userId = rows[0].Users_ID;

    await regenerateSession(req);
    req.session.userId = userId;

    res.json({
        message: "Вы успешно вошли.",
        user: await getUser(userId)
    });
}));

app.get("/api/me", asyncHandler(async (req, res) => {
    if (!req.session.userId) {
        return res.json({ user: null });
    }

    const user = await getUser(req.session.userId);

    if (!user) {
        await destroySession(req);
        return res.json({ user: null });
    }

    res.json({ user });
}));

app.post("/api/logout", asyncHandler(async (req, res) => {
    await destroySession(req);

    res.clearCookie("faceup.sid");

    res.json({
        message: "Вы вышли из аккаунта."
    });
}));

app.put("/api/profile", requireAuth, asyncHandler(async (req, res) => {
    const name = String(req.body.name || "").trim();
    const phone = String(req.body.phone || "").trim();
    const email = String(req.body.email || "")
        .trim()
        .toLowerCase();

    const password = String(req.body.password || "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            message: "Введите корректный email."
        });
    }

    if (password && password.length < 8) {
        return res.status(400).json({
            message: "Новый пароль должен содержать минимум 8 символов."
        });
    }

    try {
        if (password) {
            const hash = await bcrypt.hash(password, 12);

            await db.execute(
                `UPDATE Users
                 SET Email = ?,
                     Name_Surname = ?,
                     Phone = ?,
                     Password = ?
                 WHERE Users_ID = ?`,
                [
                    email,
                    name || null,
                    phone || null,
                    hash,
                    req.session.userId
                ]
            );

        } else {
            await db.execute(
                `UPDATE Users
                 SET Email = ?,
                     Name_Surname = ?,
                     Phone = ?
                 WHERE Users_ID = ?`,
                [
                    email,
                    name || null,
                    phone || null,
                    req.session.userId
                ]
            );
        }

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Этот email уже используется."
            });
        }

        throw error;
    }

    res.json({
        message: "Профиль обновлён.",
        user: await getUser(req.session.userId)
    });
}));

app.delete("/api/profile", requireAuth, asyncHandler(async (req, res) => {
    try {
        await db.execute(
            `DELETE FROM Users
             WHERE Users_ID = ?`,
            [req.session.userId]
        );

    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                message: "Нельзя удалить профиль: у вас есть оформленные заказы."
            });
        }

        throw error;
    }

    await destroySession(req);
    res.clearCookie("faceup.sid");

    res.json({
        message: "Профиль удалён."
    });
}));

async function getCart(userId, connection = db) {
    const [carts] = await connection.execute(
        `SELECT Cart_ID
         FROM Cart
         WHERE Users_ID = ?`,
        [userId]
    );

    if (!carts.length) {
        return {
            items: [],
            count: 0,
            total: 0
        };
    }

    const cartId = carts[0].Cart_ID;

    const [items] = await connection.execute(
        `SELECT
            ci.Product_ID AS productId,
            p.Title AS title,
            p.Price AS price,
            ci.Quantity AS qty,
            p.Price * ci.Quantity AS lineTotal
         FROM Cart_Items ci
         JOIN Products p
            ON ci.Product_ID = p.Products_ID
         WHERE ci.Cart_ID = ?
         ORDER BY ci.CartItems_ID`,
        [cartId]
    );

    const count = items.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    const total = items.reduce(
        (sum, item) => sum + Number(item.lineTotal),
        0
    );

    return { items, count, total };
}

app.get("/api/cart", requireAuth, asyncHandler(async (req, res) => {
    res.json(await getCart(req.session.userId));
}));

app.post("/api/cart", requireAuth, asyncHandler(async (req, res) => {
    const productId = Number(req.body.productId);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({
            message: "Некорректный товар."
        });
    }

    const [carts] = await db.execute(
        `SELECT Cart_ID
         FROM Cart
         WHERE Users_ID = ?`,
        [req.session.userId]
    );

    if (!carts.length) {
        return res.status(404).json({
            message: "Корзина не найдена."
        });
    }

    const cartId = carts[0].Cart_ID;

    const [result] = await db.execute(
        `INSERT INTO Cart_Items
            (Cart_ID, Product_ID, Quantity)
         SELECT ?, Products_ID, 1
         FROM Products
         WHERE Products_ID = ?
         ON DUPLICATE KEY UPDATE
            Quantity = Quantity + 1`,
        [cartId, productId]
    );

    if (!result.affectedRows) {
        return res.status(404).json({
            message: "Товар не найден."
        });
    }

    res.json(await getCart(req.session.userId));
}));

app.patch("/api/cart/:productId", requireAuth, asyncHandler(async (req, res) => {
    const productId = Number(req.params.productId);
    const quantity = Number(req.body.quantity);

    if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 0 ||
        quantity > 99
    ) {
        return res.status(400).json({
            message: "Некорректное количество."
        });
    }

    const [carts] = await db.execute(
        `SELECT Cart_ID
         FROM Cart
         WHERE Users_ID = ?`,
        [req.session.userId]
    );

    if (!carts.length) {
        return res.status(404).json({
            message: "Корзина не найдена."
        });
    }

    const cartId = carts[0].Cart_ID;

    if (quantity === 0) {
        const [result] = await db.execute(
            `DELETE FROM Cart_Items
             WHERE Cart_ID = ? AND Product_ID = ?`,
            [cartId, productId]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Товар не найден в корзине."
            });
        }

    } else {
        const [result] = await db.execute(
            `UPDATE Cart_Items
             SET Quantity = ?
             WHERE Cart_ID = ? AND Product_ID = ?`,
            [quantity, cartId, productId]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Товар не найден в корзине."
            });
        }
    }

    res.json(await getCart(req.session.userId));
}));

app.delete("/api/cart", requireAuth, asyncHandler(async (req, res) => {
    await db.execute(
        `DELETE ci
         FROM Cart_Items ci
         JOIN Cart c ON ci.Cart_ID = c.Cart_ID
         WHERE c.Users_ID = ?`,
        [req.session.userId]
    );

    res.json(await getCart(req.session.userId));
}));

app.post("/api/orders", requireAuth, asyncHandler(async (req, res) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [carts] = await connection.execute(
            `SELECT Cart_ID
             FROM Cart
             WHERE Users_ID = ?
             FOR UPDATE`,
            [req.session.userId]
        );

        if (!carts.length) {
            await connection.rollback();

            return res.status(404).json({
                message: "Корзина не найдена."
            });
        }

        const cartId = carts[0].Cart_ID;

        const [items] = await connection.execute(
            `SELECT
                ci.Product_ID,
                ci.Quantity,
                p.Price
             FROM Cart_Items ci
             JOIN Products p
                ON ci.Product_ID = p.Products_ID
             WHERE ci.Cart_ID = ?
             FOR UPDATE`,
            [cartId]
        );

        if (!items.length) {
            await connection.rollback();

            return res.status(400).json({
                message: "Корзина пуста."
            });
        }

        const total = items.reduce(
            (sum, item) =>
                sum + Number(item.Price) * item.Quantity,
            0
        );

        const [order] = await connection.execute(
            `INSERT INTO Orders (Total, Users_ID)
             VALUES (?, ?)`,
            [total.toFixed(2), req.session.userId]
        );

        for (const item of items) {
            const price = Number(item.Price);
            const lineTotal = price * item.Quantity;

            await connection.execute(
                `INSERT INTO Order_Items
                    (Orders_ID, Products_ID, Quantity, Price, Total)
                 VALUES (?, ?, ?, ?, ?)`,
                [
                    order.insertId,
                    item.Product_ID,
                    item.Quantity,
                    price.toFixed(2),
                    lineTotal.toFixed(2)
                ]
            );
        }

        await connection.execute(
            `DELETE FROM Cart_Items
             WHERE Cart_ID = ?`,
            [cartId]
        );

        await connection.commit();

        res.status(201).json({
            message: "Заказ оформлен.",
            orderId: order.insertId,
            total
        });

    } catch (error) {
        await connection.rollback();
        throw error;

    } finally {
        connection.release();
    }
}));

app.get("/api/orders", requireAuth, asyncHandler(async (req, res) => {
    const [orders] = await db.execute(
        `SELECT
            Orders_ID AS id,
            Total AS total,
            Created_at AS createdAt
         FROM Orders
         WHERE Users_ID = ?
         ORDER BY Created_at DESC`,
        [req.session.userId]
    );

    res.json(orders);
}));

app.get("/api/health", asyncHandler(async (req, res) => {
    await db.query("SELECT 1");

    res.json({
        status: "ok",
        database: "FACEUP"
    });
}));

app.use("/api", (req, res) => {
    res.status(404).json({
        message: "API-маршрут не найден."
    });
});

app.use((error, req, res, next) => {
    console.error("SERVER ERROR:", error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).json({
        message: "Внутренняя ошибка сервера."
    });
});

async function startServer() {
    try {
        await db.query("SELECT 1");

        app.listen(PORT, () => {
            console.log("FACEUP успешно запущен!");
            console.log(`Сайт: http://localhost:${PORT}`);
            console.log(`База данных: ${process.env.DB_NAME || "FACEUP"}`);
        });

    } catch (error) {
        console.error("Не удалось подключиться к MySQL:");
        console.error(error.message);
        process.exit(1);
    }
}

startServer();
