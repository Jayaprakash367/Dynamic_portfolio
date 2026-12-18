import type { ProjectId } from './collection';

export interface Study {
  accent: string;
  title: string;
  problem: string;
  constraint: string;
  process: [string, string][];
  architecture: string[];
  features: string[];
  highlight: string;
  outcome: string;
  prompt: string;
  stack?: string[];
  screens?: [string, string][];
}

export const studies: Record<ProjectId, Study> = {
  scannon: {
    accent: '#83dbff',
    title: 'What slips into the background?',
    problem: 'A presenter shares a demo. For a few frames, a visitor’s face or a document on the desk is visible. Finding every appearance by hand means reviewing the entire recording.',
    constraint: 'Subjects move and leave the frame. A mask that stays in one place can both miss a face and hide the part of the demo people need to see. A webcam feed also leaves no time for manual editing.',
    process: [
      ['Separate the inputs', 'Give recordings an upload queue and live video a camera view. Each needs different feedback about what is happening.'],
      ['Locate the details', 'Process the image frame by frame. Face, object and text detection each return regions that can be masked individually.'],
      ['Make the result visible', 'Show progress for recorded media, then offer the processed file. The live view shows the masked frames as they arrive.'],
    ],
    architecture: ['React capture', 'FastAPI', 'Detection & blur', 'Preview or export'],
    features: ['Image and video uploads', 'Live webcam masking', 'Processing status and file export'],
    highlight: 'The Python service works with bounding regions. OpenCV can blur just the pixels inside each region, leaving the rest of the frame legible. The backend also checks which optional detectors are available at startup.',
    outcome: 'A creator can process a recording before sharing it or preview masking during a live session. Both paths keep the surrounding scene in view.',
    prompt: 'Move the divider to see what a mask changes in a sample frame.',
    stack: ['React', 'FastAPI', 'OpenCV', 'MediaPipe'],
    screens: [
      ['scannon-upload.png', 'The upload view separates file selection from processing status.'],
      ['scannon-live.png', 'The live view waits for a deliberate camera start.'],
    ],
  },
  hospital: {
    accent: '#7ae4d4',
    title: 'One visit, several handoffs.',
    problem: 'At reception, a booking starts with a patient and a doctor. By the time the visit ends, billing needs the same details. Separate lists make it easy to lose the connection.',
    constraint: 'An open time slot can disappear between viewing and booking. Staff also need to find the correct appointment when a patient returns for a receipt.',
    process: [
      ['Map a visit', 'Organize patient and doctor records around the appointment, the point where their schedules meet.'],
      ['Check the slot', 'Use the chosen doctor and date to look up availability before moving to confirmation.'],
      ['Follow the record', 'Connect the scheduled visit to receipts, billing entries and the activity reports staff use later.'],
    ],
    architecture: ['Patient or staff view', 'Flask routes', 'Visit records', 'Billing & reports'],
    features: ['Doctor availability lookup', 'Patient and doctor dashboards', 'Receipts and billing reports'],
    highlight: 'The web app has separate routes for availability, booking and receipts. Keeping the appointment identifier in the receipt route ties the document to a specific visit even when a patient has several bookings.',
    outcome: 'Patients can request a time with a doctor. Staff can follow the visit through booking, payment and reporting using linked records.',
    prompt: 'Select a free appointment and confirm it. Booked times stay unavailable.',
    stack: ['Python', 'Flask', 'SQLite'],
  },
  lumora: {
    accent: '#efb490',
    title: 'How do you browse a scent?',
    problem: 'A photograph can show a bottle, but it tells a shopper very little about how a fragrance will smell an hour after application.',
    constraint: 'The page needs room for imagery, scent notes and occasion, while keeping price and cart actions within reach on a small screen.',
    process: [
      ['Structure the collection', 'Give each fragrance an identity, price, image and separate fields for its opening, heart and base notes.'],
      ['Design for comparison', 'Keep the same reading order across product pages so a shopper can compare the first impression with the dry-down.'],
      ['Carry the choice forward', 'Store the selected item in the browser and rebuild the cart and its total when the shopper returns.'],
    ],
    architecture: ['Product data', 'Collection', 'Detail view', 'Local cart'],
    features: ['Scent profiles by layer', 'Category browsing and search', 'Persistent cart and delivery flow'],
    highlight: 'The collection and detail pages read from a shared product catalogue. Each cart change updates local storage and redraws the total, so removing one product keeps the others intact.',
    outcome: 'A visitor can explore a scent by its ingredients, compare products and return to the same bag after moving between pages.',
    prompt: 'Explore the three layers of Ocean Breeze, then try adding it to a sample bag.',
    screens: [
      ['lumora.jpg', 'The storefront opens with the scent collection and a single route into shopping.'],
      ['lumora-collection.jpg', 'The arrivals shelf uses product photography to lead into individual fragrance profiles.'],
    ],
  },
  safenet: {
    accent: '#ff9357',
    title: 'Who receives an SOS?',
    problem: 'During an emergency, finding contacts, composing a message and understanding local conditions compete for attention. Those details can be prepared ahead of time.',
    constraint: 'Seeing a dashboard does not mean a person has contacts saved or a messaging service configured. The interface has to distinguish browsing, testing and sending an alert.',
    process: [
      ['Separate public and personal information', 'Make local information visible on the dashboard. Let signed-in users manage their emergency profile and contact details.'],
      ['Give the alert a clear path', 'Connect the SOS control to the alert service. Keep the message test separate so users can check their configuration independently.'],
      ['Add context', 'Bring weather, disaster alerts and map views into the same application while keeping the main SOS action visible.'],
    ],
    architecture: ['Next.js dashboard', 'Profile & contacts', 'SOS route', 'SMS service'],
    features: ['Emergency profiles and saved contacts', 'SOS and separate SMS test controls', 'Local weather, alerts and map views'],
    highlight: 'Next.js routes separate SOS requests, SMS tests, weather and voice analysis. Supabase handles account and profile access. The dashboard exposes sign-in requirements before a visitor attempts to use personal controls.',
    outcome: 'The public dashboard gives visitors a place to explore local information. Signed-in users can prepare contacts and access alert controls. Actual delivery depends on service configuration and connectivity.',
    prompt: 'Compare the app and SMS paths in a simulated alert. No messages are sent.',
    screens: [['safenet.jpg', 'SafeNet on mobile. Sign-in, SOS and SMS testing have distinct controls.']],
  },
  fraud: {
    accent: '#ffae65',
    title: 'Which transaction needs a closer look?',
    problem: 'A long transaction list gives a reviewer little indication of where to begin. The same payment amount can look very different in the context of another account or location.',
    constraint: 'Flagging every unusual payment makes the review queue noisy. A reviewer needs the context behind a flag before making a decision.',
    process: [
      ['Prepare the records', 'Bring amounts, locations and account activity into a consistent table for analysis.'],
      ['Build useful signals', 'Derive distance and transaction features, then keep the model preparation separate from the dashboard’s sample data.'],
      ['Explain a flag', 'Let a reviewer move from aggregate activity to one payment and its location history.'],
    ],
    architecture: ['Transaction records', 'Feature preparation', 'Risk scoring', 'Flask review view'],
    features: ['Transaction detail pages', 'Location analysis', 'Suspicious account review'],
    highlight: 'Pandas prepares the transaction data. The Flask application includes sample records and a score calculation, while a separate script builds the model and preprocessor. The dashboard provides a way to inspect the inputs behind a flag.',
    outcome: 'A reviewer can move from a suspicious account to a specific payment and examine its context. The demonstration illustrates review priorities using synthetic records.',
    prompt: 'Adjust the review threshold and watch the sample queue change.',
    stack: ['Python', 'Pandas', 'Flask', 'NumPy'],
  },
  career: {
    accent: '#9ce3ee',
    title: 'Give a student a shortlist.',
    problem: 'A student may enjoy mathematics, write a little code and still have no idea which job titles to look up. Long lists of occupations offer little help with that first search.',
    constraint: 'Interests, skills and academic history describe different parts of a person. A single prediction can make an exploratory question feel like a permanent decision.',
    process: [
      ['Divide the assessment', 'Group related questions into short steps so students can think about one part of their background at a time.'],
      ['Prepare the model', 'Encode the training labels and fit a random forest on the career dataset. Save the trained model for use by the prediction service.'],
      ['Show alternatives', 'Present several ranked directions with skill information so students have something concrete to research.'],
    ],
    architecture: ['Assessment form', 'Flask API', 'Random forest', 'Ranked matches'],
    features: ['Multi-step assessment', 'Three suggested paths', 'Skill and confidence charts'],
    highlight: 'The training script and prediction route have different jobs. The script prepares the model ahead of time. The route handles one assessment and returns results to the web interface.',
    outcome: 'Students finish the assessment with a small set of careers to compare and a starting point for exploring the skills each path requires.',
    prompt: 'Choose an interest to explore a sample shortlist. These examples are illustrative.',
    stack: ['JavaScript', 'Flask', 'Scikit-learn', 'Pandas'],
  },
  trailerflix: {
    accent: '#ff7671',
    title: 'From browsing to playback.',
    problem: 'Looking up a trailer often means leaving a film list, choosing among several search results and finding the way back afterward.',
    constraint: 'A viewer might be halfway through a row when they start watching. Closing the player should leave that row in place. A missing category should still leave other trailers available.',
    process: [
      ['Group the catalogue', 'Organize the home response into trending titles, new releases and genre collections.'],
      ['Separate selection from playback', 'Keep the selected title in the page state and pass its video identifier to a dedicated player.'],
      ['Preserve the browsing position', 'Open playback over the catalogue. Dismissing the player returns the viewer to the current group of films.'],
    ],
    architecture: ['React interface', 'Express API', 'YouTube Data API', 'Embedded player'],
    features: ['Language and genre browsing', 'Searchable trailer catalogue', 'Full-screen playback'],
    highlight: 'The home view checks each collection independently before rendering a row. The player only needs the selected video’s data, so changing titles does not require another catalogue request.',
    outcome: 'A viewer can explore a collection, watch a trailer and continue browsing on the same screen. The local build shown here carries the JP Movies name.',
    prompt: 'Browse the sample catalogue and open a title to inspect the viewing flow.',
    stack: ['React', 'Node.js', 'Express', 'YouTube Data API'],
    screens: [['trailerflix.jpg', 'Local JP Movies interface with a sample catalogue. Ranked rows and new releases share the same browsing pattern.']],
  },
  wallvault: {
    accent: '#bfabff',
    title: 'The right image for the right screen.',
    problem: 'A landscape can look perfect in a gallery and lose its focal point when it becomes a phone wallpaper. Downloading every candidate is a slow way to compare.',
    constraint: 'The gallery needs lightweight thumbnails, yet people want to inspect the full image before downloading. Jumping into a preview should preserve filters and favourites.',
    process: [
      ['Define the catalogue', 'Pair a thumbnail with a full image and store its title and category under a stable identifier.'],
      ['Keep the grid fast', 'Render the filtered collection with smaller images and request a larger source when a visitor opens a preview.'],
      ['Remember the shortlist', 'Store favourite identifiers in the browser so visitors can return to their picks without creating an account.'],
    ],
    architecture: ['Image catalogue', 'JavaScript filters', 'Device preview', 'Download'],
    features: ['Category and keyword filters', 'Local favourites', 'Device-specific preview and resolution options'],
    highlight: 'The preview shows the thumbnail while the larger image loads. If the request fails, the thumbnail remains visible. The current item’s index is taken from the filtered set so the next image stays in the same collection.',
    outcome: 'A visitor can narrow the collection, compare compositions and download an image while keeping a personal shortlist in the browser.',
    prompt: 'Switch between desktop and phone to compare the crop of this wallpaper.',
    screens: [['wallvault.jpg', 'WallVault’s home screen introduces the collections, search and gallery.']],
  },
  debug: {
    accent: '#a9c4ff',
    title: 'Can a team prove the fix?',
    problem: 'During a timed debugging event, a team needs to know whether a change worked. Organizers also need comparable results across teams and programming languages.',
    constraint: 'Some programs fail to run. Others run and print the wrong answer. Participants need the output as well as a score to decide what to try next.',
    process: [
      ['Set up the round', 'Associate registered teams with a challenge, the available languages and the expected output.'],
      ['Run and compare', 'Send a submission to the backend, collect the program output and compare it with the target result.'],
      ['Keep the attempt', 'Record the submission status and time so teams and organizers can review their progress.'],
    ],
    architecture: ['Team editor', 'Node.js backend', 'Execution & check', 'Score history'],
    features: ['Team registration', 'C, C++, Java and Python challenges', 'Timed submissions and automatic scoring'],
    highlight: 'Output comparison gives different implementations the same target. Showing the result alongside its expected value helps a team distinguish a logic error from an execution problem.',
    outcome: 'Teams can submit a fix, see the result and keep working against the clock. Organizers have a record of which submissions passed.',
    prompt: 'Fix a loop by changing one operator. Run the example to check its output.',
  },
};
