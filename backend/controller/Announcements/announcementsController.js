const Announcement = require("../../models/Announcements/Announcement");
const catchAsync = require("../../utils/catchAsync");

exports.getAllAnnouncements = catchAsync(async (req, res) => {
    const announcements = await Announcement.find();
    res.status(200).json({
        status: "success",
        data: announcements
    });
});

exports.createAnnouncement = catchAsync(async (req, res) => {
    const announcement = await Announcement.create(req.body);
    res.status(201).json({
        status: "success",
        data: announcement
    });
});

exports.getAnnouncement = catchAsync(async (req, res) => {
    const announcement = await Announcement.findById(req.params.id);
    res.status(200).json({
        status: "success",
        data: announcement
    });
});

exports.updateAnnouncement = catchAsync(async (req, res) => {
    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    res.status(200).json({
        status: "success",
        data: announcement
    });
});

exports.deleteAnnouncement = catchAsync(async (req, res) => {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    res.status(200).json({
        status: "success",
        data: announcement
    });
});

exports.getAnnouncementLevels = catchAsync(async (req, res) => {
    const levels = ["info", "success", "warning", "critical"];
    res.status(200).json({
        status: "success",
        data: levels
    });
});