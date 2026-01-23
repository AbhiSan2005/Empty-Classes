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

module.exports = { getEmptyClassrooms };