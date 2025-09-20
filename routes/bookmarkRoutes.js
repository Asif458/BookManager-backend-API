const express = require("express")
const router = express.Router();
const{getBookmark,
    BookmarkBySearch,
    updateBookmark,
    deleteBookmark,
    createBookmark

} = require("../controllers/bookmarkController")

//bookmark routes

router.get("/get",getBookmark)
router.get("/",BookmarkBySearch)
router.post("/",createBookmark)
router.put("/:id",updateBookmark)
router.delete("/:id",deleteBookmark)

module.exports = router;
