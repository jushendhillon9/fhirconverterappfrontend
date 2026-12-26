import { API_BASE_URL } from "../config";
import React from "react";
import { FileText, Heart, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

function ViewPatientData({
  projectId,
  region,
  datasetName,
  fhirStoreName,
  patientId,
}) {
  const [selected, setSelected] = React.useState(null);
  const [conditions, setConditions] = React.useState([]);
  const [allergies, setAllergies] = React.useState([]);
  const [error, setError] = React.useState("");
  const onTabChange = (v) => setSelected(v);
  const readJson = (response) => {
    if (!response.ok) throw new Error(response.status === 403
      ? "Only approved demo patients can be viewed."
      : "Could not load patient data.");
    setError("");
    return response.json();
  };
  const fetchConditions = () => {
    const requestedResource = "Conditions";
    const formData = new FormData();
    formData.append("patientId", patientId)
    formData.append("requestedResource", requestedResource)
    formData.append("projectId", projectId)
    formData.append("region", region)
    formData.append("datasetName", datasetName)
    formData.append("fhirStoreName", fhirStoreName)
    fetch(`${API_BASE_URL}/api/get-conditions`, {
        method: "POST",
        body: formData
    })
    .then(readJson)
    .then((data) => {
        const conditionsArray = [];
        for (let i = 0; i < (data.entry || []).length; i++) {
            if (data.entry[i].resource.code.text) {
                conditionsArray.push(data.entry[i].resource.code.text);
            }
            if (data.entry[i].resource.note) {
                conditionsArray.push(data.entry[i].resource.note[0].text);
            }
        }
        setConditions(conditionsArray);
        if (conditionsArray.length == 0) {
            setConditions(["None"]);
        }
    })
    .catch((e) => { setConditions([]); setError(e.message); })
  }
  const fetchAllergies = () => {
    const requestedResource = "AllergyIntolerances";
    const formData = new FormData();
    formData.append("patientId", patientId)
    formData.append("requestedResource", requestedResource)
    formData.append("projectId", projectId)
    formData.append("region", region)
    formData.append("datasetName", datasetName)
    formData.append("fhirStoreName", fhirStoreName)
    fetch(`${API_BASE_URL}/api/get-conditions`, {
        method: "POST",
        body: formData
    })
    .then(readJson)
    .then((data) => {
        const allergiesArray = [];
        for (let i = 0; i < (data.entry || []).length; i++) {
            if (data.entry[i].resource.code.text) {
                allergiesArray.push(data.entry[i].resource.code.text);
            }
        }
        setAllergies(allergiesArray);
        if (allergiesArray.length == 0) {
            setAllergies(["None"]);
        }
    })
    .catch((e) => { setAllergies([]); setError(e.message); })
  }
  const handleDiagnosesClick = () => {
    fetchConditions();
  }
  const handleAllergiesClick = () => {
    fetchAllergies();
  };
  return (
    <Card className="border-emerald-200/50 dark:border-emerald-800/50 shadow-xl bg-gradient-to-br from-white to-emerald-50/30 dark:from-slate-900 dark:to-emerald-950/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200">
          <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
            <FileText className="h-5 w-5 text-white" />
          </div>
          View Patient Data
        </CardTitle>
      </CardHeader>
      <CardContent>
        {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}
        <Tabs value={selected} onValueChange={onTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger
              value="Diagnoses"
              onClick={handleDiagnosesClick}
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white"
            >
              <Heart className="h-4 w-4" />
              Diagnoses
            </TabsTrigger>
            <TabsTrigger
              value="Allergies"
              onClick={handleAllergiesClick}
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-orange-500 data-[state=active]:text-white"
            >
              <AlertTriangle className="h-4 w-4" />
              Allergies
            </TabsTrigger>
          </TabsList>
          {selected === "Diagnoses" && (
          <TabsContent value="Diagnoses" className="mt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Patient Diagnoses</h3>
                <Badge variant="secondary">{conditions.length} items</Badge>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {conditions.map((condition, index) => (
                  <div key={`condition-${index}`} className="p-3 bg-muted rounded-lg border">
                    <p className="text-sm">{condition}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          )}
          {selected === "Allergies" && (
          <TabsContent value="Allergies" className="mt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Patient Allergies</h3>
                <Badge variant="secondary">{allergies.length} items</Badge>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {allergies.map((allergy, index) => (
                  <div key={`allergy-${index}`} className="p-3 bg-muted rounded-lg border">
                    <p className="text-sm">{allergy}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          )}
        </Tabs>
      </CardContent>
    </Card>
  );
}
export default ViewPatientData;