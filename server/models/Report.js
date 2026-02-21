import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
    {
        disasterType: {
            type: String,
            required: true,
            enum: ['Flood', 'Earthquake', 'Fire', 'Cyclone']
        },
        severity: { type: Number, required: true, min: 1, max: 5 },
        description: { type: String, default: '' },
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
        confidenceScore: { type: Number, default: 0 },
        credibilityScore: { type: Number, default: 0 },
        panicFlag: { type: Boolean, default: false },
        aiValidated: { type: Boolean, default: false },
        clusterCount: { type: Number, default: 0 },
        emergingZone: { type: Boolean, default: false },
        aiSummary: { type: String, default: '' },
        disasterMatch: { type: Boolean, default: false },
        validationError: { type: String, default: '' },
        submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
    },
    { timestamps: true }
);

reportSchema.index({ disasterType: 1 });
reportSchema.index({ createdAt: -1 });

const Report = mongoose.models.Report || mongoose.model('Report', reportSchema);

export default Report;
