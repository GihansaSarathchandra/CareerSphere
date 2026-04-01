const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const Job = require('../models/Job');
const WebScrape = require('../models/WebScrape');
const connectDB = require('../config/db');

const isUKLocation = (loc) => {
    if (!loc) return false;
    const ukTerms = ['uk', 'united kingdom', 'london', 'manchester', 'birmingham', 'leeds', 'glasgow', 'liverpool', 'bristol', 'sheffield', 'edinburgh', 'cardiff', 'belfast', 'england', 'scotland', 'wales', 'northern ireland'];
    const lowerLoc = loc.toLowerCase();
    return ukTerms.some(term => lowerLoc.includes(term));
};

const cleanDatabase = async () => {
    try {
        await connectDB();
        console.log('Connected to database for cleaning...');

        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        // 1. Clean Job collection (exact searches/cache)
        console.log('Cleaning Job collection...');
        const jobs = await Job.find({});
        let jobDeleteCount = 0;
        for (const job of jobs) {
            if (!isUKLocation(job.location)) {
                await Job.deleteOne({ _id: job._id });
                jobDeleteCount++;
            }
        }
        console.log(`Deleted ${jobDeleteCount} non-UK jobs from Job collection.`);

        // 2. Clean WebScrape collection
        console.log('Cleaning WebScrape collection...');
        const scrapes = await WebScrape.find({});
        let scrapeUpdateCount = 0;
        let scrapeDeleteCount = 0;
        let nestedJobDeleteCount = 0;

        for (const scrape of scrapes) {
            // Delete old scrapes (older than 30 days)
            if (scrape.createdAt < thirtyDaysAgo) {
                await WebScrape.deleteOne({ _id: scrape._id });
                scrapeDeleteCount++;
                continue;
            }

            // Filter nested jobs in recent scrapes
            if (scrape.scrapedData && scrape.scrapedData.jobs) {
                const initialCount = scrape.scrapedData.jobs.length;
                const filteredJobs = scrape.scrapedData.jobs.filter(job => isUKLocation(job.location));

                if (filteredJobs.length !== initialCount) {
                    nestedJobDeleteCount += (initialCount - filteredJobs.length);
                    scrape.scrapedData.jobs = filteredJobs;
                    scrape.scrapedData.total_jobs = filteredJobs.length;
                    await scrape.save();
                    scrapeUpdateCount++;
                }
            }
        }

        console.log(`Deleted ${scrapeDeleteCount} old scrapes.`);
        console.log(`Updated ${scrapeUpdateCount} scrapes and removed ${nestedJobDeleteCount} non-UK nested jobs.`);

        console.log('Database cleaning complete.');
        process.exit(0);
    } catch (error) {
        console.error('Cleaning Error:', error);
        process.exit(1);
    }
};

cleanDatabase();
