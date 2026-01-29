import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StudentForm from '@/components/StudentForm';

const Assessment = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Career Assessment
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Answer a few questions about your academic background, skills, and interests 
              to receive personalized career recommendations.
            </p>
          </div>

          <StudentForm />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Assessment;
