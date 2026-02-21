import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema(
  {
    careerId: { type: String, required: true },
    compatibilityScore: { type: Number, required: true },
    reason: { type: String, default: '' }
  },
  { _id: false }
);

const assessmentResultSchema = new mongoose.Schema(
  {
    assessment: { type: mongoose.Schema.Types.Mixed, default: {} },
    recommendations: [recommendationSchema],
    narrative: { type: String, default: '' },
    detailedAnalysis: { type: String, default: '' },
    aiMeta: {
      model: String,
      usedReasoning: Boolean,
      parseSuccess: Boolean
    }
  },
  { timestamps: true }
);

const AssessmentResult = mongoose.models.AssessmentResult || mongoose.model('AssessmentResult', assessmentResultSchema);

export default AssessmentResult;
