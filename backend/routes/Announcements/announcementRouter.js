const express = require('express');
const announcementRouter = express.Router();
const {
    getAllAnnouncements,
    createAnnouncement,
    getAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    getAnnouncementLevels
} = require('../../controller/Announcements/announcementsController');


announcementRouter.route('/').get(getAllAnnouncements).post(createAnnouncement);
announcementRouter.route("/levels").get(getAnnouncementLevels);
announcementRouter.route('/:id').delete(deleteAnnouncement).get(getAnnouncement).patch(updateAnnouncement);
module.exports = announcementRouter;