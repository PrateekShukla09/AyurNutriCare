const PatientProfile = () => {
  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="h2 fw-bold text-success">Patient Profile</h1>
          <p className="text-muted">Comprehensive patient management with Ayurvedic insights</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <div className="rounded-circle bg-success bg-opacity-10 mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <span className="h3 text-success mb-0">👤</span>
                </div>
                <h3 className="h4 fw-bold">Priya Sharma</h3>
                <p className="text-muted">Age: 32 • Female</p>
              </div>

              <div className="mb-4">
                <h5 className="fw-bold text-success mb-3">Dosha Analysis</h5>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-medium">Vata</span>
                    <span className="small text-muted">60%</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div className="progress-bar bg-info" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-medium">Pitta</span>
                    <span className="small text-muted">25%</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div className="progress-bar bg-warning" style={{ width: '25%' }}></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small fw-medium">Kapha</span>
                    <span className="small text-muted">15%</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div className="progress-bar bg-success" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <p className="small text-muted mt-2">
                  <strong>Primary Constitution:</strong> Vata-Pitta
                </p>
              </div>

              <div className="mb-4">
                <h5 className="fw-bold text-success mb-3">Basic Information</h5>
                <div className="row g-2 small">
                  <div className="col-6">
                    <div className="text-muted">Height</div>
                    <div className="fw-medium">5'4"</div>
                  </div>
                  <div className="col-6">
                    <div className="text-muted">Weight</div>
                    <div className="fw-medium">58 kg</div>
                  </div>
                  <div className="col-6">
                    <div className="text-muted">BMI</div>
                    <div className="fw-medium">22.5</div>
                  </div>
                  <div className="col-6">
                    <div className="text-muted">Activity</div>
                    <div className="fw-medium">Moderate</div>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="fw-bold text-success mb-3">Health Metrics</h5>
                <div className="row g-2 small">
                  <div className="col-12">
                    <div className="text-muted">Digestive Fire (Agni)</div>
                    <div className="fw-medium text-warning">Moderate</div>
                  </div>
                  <div className="col-12">
                    <div className="text-muted">Sleep Quality</div>
                    <div className="fw-medium text-info">Good</div>
                  </div>
                  <div className="col-12">
                    <div className="text-muted">Stress Level</div>
                    <div className="fw-medium text-warning">Medium</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="h4 fw-bold text-success mb-0">Personalized Diet Plan</h3>
                <span className="badge bg-success">Active Plan</span>
              </div>

              <div className="mb-4">
                <div className="row g-3">
                  <div className="col-md-3">
                    <div className="text-center p-3 bg-light rounded">
                      <div className="h5 fw-bold text-success mb-1">1,800</div>
                      <small className="text-muted">Daily Calories</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 bg-light rounded">
                      <div className="h5 fw-bold text-info mb-1">45%</div>
                      <small className="text-muted">Carbs</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 bg-light rounded">
                      <div className="h5 fw-bold text-warning mb-1">25%</div>
                      <small className="text-muted">Protein</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 bg-light rounded">
                      <div className="h5 fw-bold text-danger mb-1">30%</div>
                      <small className="text-muted">Fats</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <h5 className="fw-bold text-success mb-3">🌅 Morning Meal</h5>
                  <div className="bg-light rounded p-3">
                    <div className="fw-medium mb-2">Warm Oatmeal with Almonds</div>
                    <div className="small text-muted mb-2">
                      <span className="badge bg-warning bg-opacity-10 text-warning me-2">Sweet</span>
                      <span className="badge bg-info bg-opacity-10 text-info">Warm</span>
                    </div>
                    <div className="row g-2 small">
                      <div className="col-4">
                        <div className="text-muted">Calories</div>
                        <div className="fw-medium">320</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Carbs</div>
                        <div className="fw-medium">45g</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Protein</div>
                        <div className="fw-medium">12g</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <h5 className="fw-bold text-success mb-3">🌞 Lunch</h5>
                  <div className="bg-light rounded p-3">
                    <div className="fw-medium mb-2">Quinoa Bowl with Vegetables</div>
                    <div className="small text-muted mb-2">
                      <span className="badge bg-success bg-opacity-10 text-success me-2">Bitter</span>
                      <span className="badge bg-warning bg-opacity-10 text-warning">Warm</span>
                    </div>
                    <div className="row g-2 small">
                      <div className="col-4">
                        <div className="text-muted">Calories</div>
                        <div className="fw-medium">450</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Carbs</div>
                        <div className="fw-medium">55g</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Protein</div>
                        <div className="fw-medium">18g</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <h5 className="fw-bold text-success mb-3">🌅 Evening Snack</h5>
                  <div className="bg-light rounded p-3">
                    <div className="fw-medium mb-2">Herbal Tea with Dates</div>
                    <div className="small text-muted mb-2">
                      <span className="badge bg-warning bg-opacity-10 text-warning me-2">Sweet</span>
                      <span className="badge bg-info bg-opacity-10 text-info">Warm</span>
                    </div>
                    <div className="row g-2 small">
                      <div className="col-4">
                        <div className="text-muted">Calories</div>
                        <div className="fw-medium">120</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Carbs</div>
                        <div className="fw-medium">28g</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Protein</div>
                        <div className="fw-medium">2g</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <h5 className="fw-bold text-success mb-3">🌙 Dinner</h5>
                  <div className="bg-light rounded p-3">
                    <div className="fw-medium mb-2">Mung Dal with Vegetables</div>
                    <div className="small text-muted mb-2">
                      <span className="badge bg-success bg-opacity-10 text-success me-2">Astringent</span>
                      <span className="badge bg-warning bg-opacity-10 text-warning">Warm</span>
                    </div>
                    <div className="row g-2 small">
                      <div className="col-4">
                        <div className="text-muted">Calories</div>
                        <div className="fw-medium">380</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Carbs</div>
                        <div className="fw-medium">42g</div>
                      </div>
                      <div className="col-4">
                        <div className="text-muted">Protein</div>
                        <div className="fw-medium">20g</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="fw-bold text-success mb-3">🌿 Ayurvedic Recommendations</h5>
                <div className="bg-success bg-opacity-10 rounded p-3">
                  <ul className="list-unstyled mb-0">
                    <li className="mb-2">
                      <span className="text-success">✓</span> Start day with warm water and lemon
                    </li>
                    <li className="mb-2">
                      <span className="text-success">✓</span> Avoid cold drinks and raw foods
                    </li>
                    <li className="mb-2">
                      <span className="text-success">✓</span> Include warming spices: ginger, cinnamon, cardamom
                    </li>
                    <li className="mb-0">
                      <span className="text-success">✓</span> Practice mindful eating in calm environment
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;