import fs from "fs"
import path from "path"

const uploadDir = path.resolve("./temp")

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskstorage({
    destination(req, file, cb) {
        cb(null, uploadDir)
    },
    filename(req, file, cb) {
        cb(null, `${Date.now}-${file.originalname}`)
    }
})

const fileFilter = (req, file, cb) => {
    if (file.mimeType == "application/pdf" || file.mimeType.startsWith("image/")) {
        cb(null, true)
    } else {
        cb(new Error("Only PDF and Images are allowed."))
    }
}
export default multer({
    storage, fileFilter, limits: {
        fileSize: 20 * 1024 * 1024
    }
})