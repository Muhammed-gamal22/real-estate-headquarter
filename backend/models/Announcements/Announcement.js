const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
   announce_title: {
    type: String,
    required: true
   },
   announce_description: {
    type: String,
    required: true
   },
   announce_target_audience: {
    type: String,
    required: true
   },
   announce_level: {
    type: String,
    required: true
   },
   is_active: {
    type: Boolean,
    default: false
   },
   created_at: {
    type: Date,
    default: Date.now
   }
},{
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});
announcementSchema.virtual('announce_target_audience_name').get(function() {
    if(this.announce_target_audience === "1") return "أساسى"
    if(this.announce_target_audience === "2") return "إحترافى"
    if(this.announce_target_audience === "3") return "مؤسسى"
});
const Announcement = mongoose.model('Announcement', announcementSchema);

module.exports = Announcement;