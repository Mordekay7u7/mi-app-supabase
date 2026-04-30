import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://sfjetpgiwfynotgqridb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmamV0cGdpd2Z5bm90Z3FyaWRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0OTEyMTgsImV4cCI6MjA5MzA2NzIxOH0.EryAsr8voFxG4dG0PqseTRaO1-aJdCxu_zaxuoX_Lmg'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerVehicles() {
 const { data, error } = await supabase
 .from('Vehicles')
 .select('*')
 if (error) {
 console.log('Error:', error)
 } else {
 console.log('Datos:', data)
 console.table(data);
 }
}
obtenerVehicles()