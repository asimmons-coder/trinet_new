import React from 'react';

const App = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#F0F3F7',
      fontFamily: "'Barlow', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700;800&display=swap');`}
      </style>
      
      {/* Hero Section */}
      <div style={{
        background: '#466FF6',
        padding: '48px 40px 56px',
        color: 'white',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <img 
            src="https://storage.googleapis.com/boon-public-assets/Wordmark_White.png" 
            alt="Boon" 
            style={{ height: '28px', marginBottom: '32px' }}
          />
          
          <div style={{
            fontSize: '12px',
            fontWeight: '600',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            opacity: 0.7,
            marginBottom: '12px',
          }}>
            Prepared for TriNet
          </div>
          
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            margin: '0 0 16px 0',
            lineHeight: '1.1',
          }}>
            Coaching Overview
          </h1>
          
          <p style={{
            fontSize: '18px',
            fontWeight: '400',
            opacity: 0.9,
            maxWidth: '600px',
            lineHeight: '1.5',
            margin: 0,
          }}>
            One program that covers coaching, development, and workshops—built around your competencies, not ours.
          </p>
        </div>
      </div>

      {/* What It Is Section */}
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto',
        padding: '56px 40px',
      }}>
        <div style={{
          fontSize: '12px',
          fontWeight: '600',
          color: '#466FF6',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          What It Is
        </div>
        
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#2E353D',
          margin: '0 0 16px 0',
        }}>
          Four products, one ecosystem
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: '#2E353D',
          lineHeight: '1.6',
          opacity: 0.8,
          maxWidth: '700px',
          marginBottom: '40px',
        }}>
          Most companies use different vendors for executive coaching, leadership development, and team workshops. 
          They don't talk to each other. Progress gets lost. We built Boon so everything connects—same coaches, 
          same competency framework, same visibility for managers.
        </p>

        {/* Product Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
        }}>
          {/* SCALE */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '28px',
            borderLeft: '4px solid #466FF6',
          }}>
            <div style={{
              fontSize: '11px',
              fontWeight: '700',
              color: '#466FF6',
              letterSpacing: '0.1em',
              marginBottom: '8px',
            }}>
              SCALE
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#2E353D',
              margin: '0 0 12px 0',
            }}>
              1:1 coaching for everyone—not just execs
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#2E353D',
              lineHeight: '1.6',
              opacity: 0.7,
              margin: '0 0 16px 0',
            }}>
              On-demand coaching available to the full organization. Employees book sessions when they need support—career decisions, 
              difficult conversations, stress management. No waitlist, no approval required.
            </p>
            <div style={{
              fontSize: '13px',
              color: '#2E353D',
              opacity: 0.5,
            }}>
              30-min sessions · $80/session · Pay only for what's used
            </div>
          </div>

          {/* GROW */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '28px',
            borderLeft: '4px solid #6CD893',
          }}>
            <div style={{
              fontSize: '11px',
              fontWeight: '700',
              color: '#6CD893',
              letterSpacing: '0.1em',
              marginBottom: '8px',
            }}>
              GROW
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#2E353D',
              margin: '0 0 12px 0',
            }}>
              When your managers are underwater
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#2E353D',
              lineHeight: '1.6',
              opacity: 0.7,
              margin: '0 0 16px 0',
            }}>
              Cohort-based coaching for high-potential leaders. Each participant works 1:1 with a coach matched to their goals, 
              with progress tied to your leadership competencies. Managers have visibility into focus areas and change over time.
            </p>
            <div style={{
              fontSize: '13px',
              color: '#2E353D',
              opacity: 0.5,
            }}>
              45-min sessions · $175/session · 8-12 sessions over 4-6 months
            </div>
          </div>

          {/* EXEC */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '28px',
            borderLeft: '4px solid #2E353D',
          }}>
            <div style={{
              fontSize: '11px',
              fontWeight: '700',
              color: '#2E353D',
              letterSpacing: '0.1em',
              marginBottom: '8px',
            }}>
              EXEC
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#2E353D',
              margin: '0 0 12px 0',
            }}>
              When the stakes are highest
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#2E353D',
              lineHeight: '1.6',
              opacity: 0.7,
              margin: '0 0 16px 0',
            }}>
              Executive coaching for senior leaders who need a confidential thought partner. Includes 360 feedback integration, 
              Hogan or other assessments, and longer-arc development. Coaches are former C-suite and SVP-level operators.
            </p>
            <div style={{
              fontSize: '13px',
              color: '#2E353D',
              opacity: 0.5,
            }}>
              60-min sessions · $5,000 for 8 sessions · 360 integration included
            </div>
          </div>

          {/* TOGETHER */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '28px',
            borderLeft: '4px solid #C47ACC',
          }}>
            <div style={{
              fontSize: '11px',
              fontWeight: '700',
              color: '#C47ACC',
              letterSpacing: '0.1em',
              marginBottom: '8px',
            }}>
              TOGETHER
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#2E353D',
              margin: '0 0 12px 0',
            }}>
              When the team needs to get on the same page
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#2E353D',
              lineHeight: '1.6',
              opacity: 0.7,
              margin: '0 0 16px 0',
            }}>
              Group workshops and team coaching for offsites, leadership programs, or moments when a team needs shared language. 
              Custom-designed around your goals, facilitated by experts in the relevant topic.
            </p>
            <div style={{
              fontSize: '13px',
              color: '#2E353D',
              opacity: 0.5,
            }}>
              90-min workshops · Priced per session · Can combine with 1:1 coaching
            </div>
          </div>
        </div>
      </div>

      {/* How It's Different Section */}
      <div style={{ 
        background: 'white',
        padding: '56px 40px',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            fontSize: '12px',
            fontWeight: '600',
            color: '#466FF6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}>
            How It's Different
          </div>
          
          <h2 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#2E353D',
            margin: '0 0 32px 0',
          }}>
            What you told us matters
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '32px',
          }}>
            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2E353D',
                margin: '0 0 8px 0',
              }}>
                "We can't see the ROI"
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#2E353D',
                lineHeight: '1.6',
                opacity: 0.7,
                margin: 0,
              }}>
                We tie coaching to your competencies, not generic ones. Pre/post assessments, manager feedback, 
                and engagement data show what's actually shifting—not just whether people liked their coach.
              </p>
            </div>

            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2E353D',
                margin: '0 0 8px 0',
              }}>
                "Managers are disconnected"
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#2E353D',
                lineHeight: '1.6',
                opacity: 0.7,
                margin: 0,
              }}>
                Managers get a dashboard showing focus areas, session count, and progress—without seeing 
                confidential content. They can request alignment calls with the coach directly.
              </p>
            </div>

            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2E353D',
                margin: '0 0 8px 0',
              }}>
                "We're paying for licenses we don't use"
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#2E353D',
                lineHeight: '1.6',
                opacity: 0.7,
                margin: 0,
              }}>
                Usage-based pricing. You pay for sessions that happen, not seats that sit empty. 
                No annual license minimums, no "use it or lose it."
              </p>
            </div>

            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#2E353D',
                margin: '0 0 8px 0',
              }}>
                "It feels like a perk, not a program"
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#2E353D',
                lineHeight: '1.6',
                opacity: 0.7,
                margin: 0,
              }}>
                We build coaching into your leadership development programs—not as a standalone benefit. 
                Same competency framework, same reporting, same story across Scale, Grow, Exec, and Together.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coaches Section */}
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto',
        padding: '56px 40px',
      }}>
        <div style={{
          fontSize: '12px',
          fontWeight: '600',
          color: '#466FF6',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          Our Coaches
        </div>
        
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#2E353D',
          margin: '0 0 16px 0',
        }}>
          Operators coaching operators
        </h2>
        
        <p style={{
          fontSize: '16px',
          color: '#2E353D',
          lineHeight: '1.6',
          opacity: 0.8,
          maxWidth: '700px',
          marginBottom: '16px',
        }}>
          Every Boon coach is ICF-credentialed and has operated at the level they're coaching. 
          Former executives, functional leaders, and builders who understand the decisions your people are actually making.
        </p>
        
        <p style={{
          fontSize: '14px',
          color: '#2E353D',
          lineHeight: '1.6',
          opacity: 0.6,
          maxWidth: '700px',
        }}>
          Participants get matched to 2-3 coach options within 24 hours based on their goals, industry, and development areas. 
          If the fit isn't right, they can switch anytime.
        </p>
      </div>

      {/* Footer */}
      <div style={{ 
        background: '#F0F3F7',
        padding: '32px 40px',
        borderTop: '1px solid #E2E8F0',
      }}>
        <div style={{ 
          maxWidth: '900px', 
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <img 
            src="https://storage.googleapis.com/boon-public-assets/Wordmark_Blue%20(8)%20(1).png" 
            alt="Boon" 
            style={{ height: '22px' }}
          />
          <span style={{
            fontSize: '13px',
            color: '#2E353D',
            opacity: 0.5,
          }}>
            boon-health.com · January 2026
          </span>
        </div>
      </div>
    </div>
  );
};

export default App;
