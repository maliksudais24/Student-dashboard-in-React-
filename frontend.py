from flask import Flask, jsonify
from flask_cors import CORS
from oop_project import studentdatavisulaizer  # your existing class
from collections import Counter


app = Flask(__name__)
CORS(app)
visualizer = studentdatavisulaizer('student_real_data.csv')

@app.route('/api/fields')
def get_fields():
    from collections import Counter
    field_count = Counter([field.strip() for fields in visualizer.df['SelectedFields'] for field in fields])
    return jsonify(field_count)

@app.route('/api/skills')
def get_skills():
    from collections import Counter
    all_skills = [skill.strip() for skills in visualizer.df['Skills'] for skill in skills]
    skill_counts = Counter(all_skills)
    return jsonify(skill_counts)

@app.route('/api/subjects')
def get_subjects():
    subject_counts = Counter(visualizer.subjectlist).most_common(10)
    return jsonify(dict(subject_counts))


@app.route('/api/top-fields-skills')
def get_top_fields_skills():
    from collections import Counter
    field_counter = Counter([field.strip() for fields in visualizer.df['SelectedFields'] for field in fields])
    skill_counter = Counter([skill.strip() for skills in visualizer.df['Skills'] for skill in skills])
    return jsonify({
        'top_fields': dict(field_counter.most_common(5)),
        'top_skills': dict(skill_counter.most_common(5))
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
