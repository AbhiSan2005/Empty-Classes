const Report = require('./model');
const connectToDB = require('./connectDB');

const getEmptyClassrooms = async (req, res) => {
    await connectToDB();
    try {
        const report = await Report.findOne().sort({ createdAt: -1 });
        if (!report) {
            return res.status(404).json({ error: 'No data found' });
        }

        const { day, time } = req.query;
        let responseData = report.data;

        if (day && responseData[day]) {
            responseData = responseData[day];
            if (time && responseData[time]) {
                responseData = responseData[time];
            }
        }

        res.status(200).json(responseData);
    } catch (error) {
        console.error('Error fetching classrooms:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const removeEmptyClassroom = async (req, res) => {
    await connectToDB();
    try {
        const { day, time } = req.query;
        const { classroom } = req.body;

        if (!day || !time || !classroom) {
            return res.status(400).json({ error: 'Missing required parameters: day, time, classroom' });
        }

        const report = await Report.findOne().sort({ createdAt: -1 });
        if (!report) {
            return res.status(404).json({ error: 'No data found' });
        }

        const path = `data.${day}.${time}`;

        const updateResult = await Report.updateOne(
            { _id: report._id },
            { $pull: { [path]: classroom } }
        );

        if (updateResult.modifiedCount === 0) {
            return res.status(404).json({ error: 'Classroom not found or already removed' });
        }

        res.status(200).json({ message: 'Classroom removed successfully' });
    }
    catch (error) {
        console.error('Error removing classroom:', error);
        res.status(500).json({ error: 'Server error' });
    }  
}

module.exports = { getEmptyClassrooms, removeEmptyClassroom };