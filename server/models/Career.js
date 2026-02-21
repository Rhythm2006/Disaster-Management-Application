import mongoose from 'mongoose';

const skillGapSchema = new mongoose.Schema(
  {
    skill: { type: String, required: true },
    current: { type: Number, required: true },
    target: { type: Number, required: true }
  },
  { _id: false }
);

const salaryInsightsSchema = new mongoose.Schema(
  {
    usMedian: String,
    topPercentile: String,
    entryRange: String
  },
  { _id: false }
);

const careerSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    compatibilityScore: { type: Number, required: true },
    summary: { type: String, required: true },
    requiredSkills: [{ type: String, required: true }],
    skillGaps: [skillGapSchema],
    salaryInsights: salaryInsightsSchema,
    growthOutlook: String,
    roadmap: [{ type: String }],
    actionSteps: [{ type: String }]
  },
  { timestamps: true }
);

const Career = mongoose.models.Career || mongoose.model('Career', careerSchema);

export default Career;
