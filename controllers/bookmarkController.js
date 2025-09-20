const Bookmark = require("../model/bookmarkSchema")

const createBookmark  = async(req,res,next)=>{
    try{
        const bookmark =  new Bookmark(req.body);
        bookmark.save()
        res.json(bookmark)
    } catch(err){
        next(err)
    }

}

const getBookmark = async(req,res,next)=>{
    try{
        const bookmark =  await Bookmark.find()
        res.json(bookmark)
    } catch(err){
        next(err)
    }
}

const BookmarkBySearch = async(req,res,next)=>{
    try{
        console.log(req.query);
        
        const bookmark =  await Bookmark.find(req.query)
        res.json(bookmark)
    } catch(err){
        next(err)
    }
}


const updateBookmark = async(req,res,next)=>{
    try{
        const updatedBookmark = await Bookmark.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.json(updateBookmark)
    } catch(err){
        next(err)
    }
}

const deleteBookmark = async(req,res,next)=>{
    try{
        await Bookmark.findByIdAndDelete(req.params.id)
        res.json({message:"user successfully deletded"})
    } catch(err){
        next(err)
    }

    
}

module.exports = {
    createBookmark,
    getBookmark,
    updateBookmark,
    deleteBookmark,
    BookmarkBySearch
}


